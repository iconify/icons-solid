import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ihnkkflcd.css';
import '../../css/d/d0uqrjbzl.css';
import '../../css/s/solkgdcqx.css';
import '../../css/v/vi_w7lm8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ihnkkflcd"/><path class="d0uqrjbzl"/><path class="solkgdcqx"/><path class="vi_w7lm8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-left-broken"} {...others} />);
}

export default Component;
