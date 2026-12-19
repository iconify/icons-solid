import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/y/y9a841bec.css';
import '../../css/t/txvzdv1jj.css';
import '../../css/j/jfotr4bzv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="y9a841bec"/><path class="txvzdv1jj"/><path class="jfotr4bzv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hex-hex-broken"} {...others} />);
}

export default Component;
