import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ufzrkr1ax.css';
import '../../css/y/yukx6eb0d.css';
import '../../css/b/bc9z2st7z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ufzrkr1ax"/><circle class="yukx6eb0d"/><path class="bc9z2st7z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:story"} {...others} />);
}

export default Component;
