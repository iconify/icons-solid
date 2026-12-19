import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w_9gb-b4h.css';
import '../../css/f/fgvao7xzl.css';
import '../../css/b/bd6pzesht.css';
import '../../css/v/v1mu9safc.css';
import '../../css/z/zr2wsub6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w_9gb-b4h"/><path class="fgvao7xzl"/><path class="bd6pzesht"/><path class="v1mu9safc"/><path class="zr2wsub6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:keyboard-broken"} {...others} />);
}

export default Component;
