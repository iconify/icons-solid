import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eegq0i89n.css';
import '../../css/i/i48k44b9w.css';
import '../../css/j/j3mhytb4s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eegq0i89n"/><path class="i48k44b9w"/><path class="j3mhytb4s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:main-component-broken"} {...others} />);
}

export default Component;
