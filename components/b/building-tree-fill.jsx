import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.n985swzas {
  fill: currentColor;
  d: path("M14 6v13h4v-2.171A3 3 0 0 1 16 14v-3a3 3 0 1 1 6 0v3c0 1.27-.803 2.405-2 2.829V19h1a1 1 0 0 1 0 2H9v-5a1 1 0 0 0-2 0v5H3a1 1 0 0 1-1-1V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3M9 7H7a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2m0 4H7a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2");
}
</style><path class="n985swzas"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:building-tree-fill"} {...others} />);
}

export default Component;
