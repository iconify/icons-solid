import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/durfkfm1u.css';
import '../../css/i/iwg2zqbsa.css';
import '../../css/u/upiwmibxp.css';
import '../../css/y/y9s-a0xka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="durfkfm1u"/><path class="iwg2zqbsa"/><path class="upiwmibxp"/><path class="y9s-a0xka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-remove-2"} {...others} />);
}

export default Component;
