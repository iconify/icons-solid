import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tdv9d8sax.css';
import '../../css/d/dmwhywbbm.css';
import '../../css/h/hhvqs8szk.css';
import '../../css/u/ukmdnll_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tdv9d8sax"/><path class="dmwhywbbm"/><path class="hhvqs8szk"/><path class="ukmdnll_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:backward-15-seconds"} {...others} />);
}

export default Component;
