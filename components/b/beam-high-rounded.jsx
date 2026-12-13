import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a2-13qb9f {
  fill: currentColor;
  d: path("M20.588 15.938q-.413 1.912-1.138 3.437q-.425.85-1.325 1.138t-1.8-.038l-12-4.3q-.6-.2-.963-.712T3 14.3V9.7q0-.65.363-1.162t.962-.713l12-4.3q.9-.325 1.788-.025t1.337 1.125q.725 1.525 1.138 3.438T21 12t-.413 3.938");
}
</style><path class="a2-13qb9f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-symbols:beam-high-rounded"} {...others} />);
}

export default Component;
