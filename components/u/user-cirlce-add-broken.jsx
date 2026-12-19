import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tpm70krce.css';
import '../../css/z/z0lam9lme.css';
import '../../css/n/n6-qjn08w.css';
import '../../css/o/o76dt8kkm.css';
import '../../css/t/tuxjg97hh.css';
import '../../css/x/xlt9yabid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tpm70krce"/><path class="z0lam9lme"/><path class="n6-qjn08w"/><path class="o76dt8kkm"/><path class="tuxjg97hh"/><path class="xlt9yabid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-cirlce-add-broken"} {...others} />);
}

export default Component;
