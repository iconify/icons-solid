import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pfwmdbccv.css';
import '../../css/u/u5xwn3olp.css';
import '../../css/c/cbih0kbax.css';
import '../../css/g/ggd1kwbxn.css';
import '../../css/m/mzhh6vu0n.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="pfwmdbccv"/><path class="u5xwn3olp"/><path class="cbih0kbax"/><path class="ggd1kwbxn"/><path class="mzhh6vu0n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:air-conditioner"} {...others} />);
}

export default Component;
