import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r9ro8bcuf.css';
import '../../css/w/w3bv8fbke.css';
import '../../css/j/joeqn3big.css';
import '../../css/q/qbtpwqbko.css';
import '../../css/u/ur-v23sae.css';
import '../../css/d/dhl3jmd_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r9ro8bcuf"/><path class="w3bv8fbke"/><path class="joeqn3big"/><path class="qbtpwqbko"/><path class="ur-v23sae"/><path class="dhl3jmd_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:nightstand"} {...others} />);
}

export default Component;
