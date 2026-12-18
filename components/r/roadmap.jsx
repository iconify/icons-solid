import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iot770bfd.css';
import '../../css/p/peiq2hfxm.css';
import '../../css/j/jy_hihb_a.css';
import '../../css/e/ee9245bak.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="iot770bfd"/><circle class="peiq2hfxm"/><circle class="jy_hihb_a"/><path class="ee9245bak"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:roadmap"} {...others} />);
}

export default Component;
