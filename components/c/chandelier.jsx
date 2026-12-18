import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/n/nphbxwy1w.css';
import '../../css/i/i_8xberng.css';
import '../../css/d/dkcg_4bdw.css';
import '../../css/r/r0jr02bnv.css';
import '../../css/g/g0ng_wbca.css';
import '../../css/f/fq17uijpk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="nphbxwy1w"/><path class="i_8xberng"/><path class="dkcg_4bdw"/><circle class="r0jr02bnv"/><circle class="g0ng_wbca"/><circle class="fq17uijpk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:chandelier"} {...others} />);
}

export default Component;
