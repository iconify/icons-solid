import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f6txxbbfa.css';
import '../../css/g/gxo705l0w.css';
import '../../css/x/x26uvrb9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f6txxbbfa"/><path class="gxo705l0w"/><path class="x26uvrb9t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-cross-broken"} {...others} />);
}

export default Component;
