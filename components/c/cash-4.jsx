import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/w/wp6siabyh.css';
import '../../css/f/fvqf2nb9q.css';
import '../../css/d/d2_eoebss.css';
import '../../css/r/rx91x-bbl.css';
import '../../css/t/t18k_vhfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a_3o88bxn"/><path class="wp6siabyh"/><path class="fvqf2nb9q"/><path class="d2_eoebss"/><path class="rx91x-bbl"/><path class="t18k_vhfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cash-4"} {...others} />);
}

export default Component;
