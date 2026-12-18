import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ivt6-ilbn.css';
import '../../css/r/rffrptalk.css';
import '../../css/g/gfgtugazh.css';
import '../../css/d/d0k9ylbon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ivt6-ilbn"/><path class="rffrptalk"/><circle class="gfgtugazh"/><circle class="d0k9ylbon"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cauldron"} {...others} />);
}

export default Component;
