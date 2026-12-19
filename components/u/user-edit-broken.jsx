import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/faq01y-jw.css';
import '../../css/v/vdcnohbxs.css';
import '../../css/z/zvigwjora.css';
import '../../css/b/b0p69ac5s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="faq01y-jw"/><path class="vdcnohbxs"/><path class="zvigwjora"/><path class="b0p69ac5s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-edit-broken"} {...others} />);
}

export default Component;
