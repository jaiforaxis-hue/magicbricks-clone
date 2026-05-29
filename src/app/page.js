import Navbar from '@/components/Navbar';
import HeroSearch from '@/components/HeroSearch';
import PropertyCard from '@/components/PropertyCard';
import styles from './page.module.css';
import connectToDatabase from '@/lib/mongodb';
import Property from '@/models/Property';

const serializeProperty = (prop) => ({
  ...prop.toObject(),
  _id: prop._id.toString(),
  id: prop._id.toString(),
  createdAt: prop.createdAt?.toISOString?.(),
});

export default async function Home() {
  await connectToDatabase();

  const featuredProperties = await Property.find({}).sort({ createdAt: -1 }).limit(3);
  const newLaunches = await Property.find({ isNewProperty: true }).sort({ createdAt: -1 }).limit(3);

  return (
    <main>
      <Navbar />
      <HeroSearch />
      
      <section className={`container ${styles.featuredSection}`}>
        <h2 className={styles.sectionTitle}>Featured Properties</h2>
        <div className={styles.propertyGrid}>
          {featuredProperties.length === 0 ? (
            <div style={{textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-muted)'}}>
              No properties found. Post a property to see it here!
            </div>
          ) : (
            featuredProperties.map(prop => {
              const property = serializeProperty(prop);
              return <PropertyCard key={property.id} property={property} />;
            })
          )}
        </div>
      </section>

      <section className={`container ${styles.featuredSection}`}>
        <h2 className={styles.sectionTitle}>New Launches</h2>
        <div className={styles.propertyGrid}>
          {newLaunches.length === 0 ? (
            <div style={{textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-muted)'}}>
              No new launches are available yet. Check back soon.
            </div>
          ) : (
            newLaunches.map(prop => {
              const property = serializeProperty(prop);
              return <PropertyCard key={property.id} property={property} />;
            })
          )}
        </div>
      </section>
    </main>
  );
}

