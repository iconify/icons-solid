import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z5p-vo4og.css';
import '../../css/v/vas6i4b-i.css';
import '../../css/i/iwgvmeuuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z5p-vo4og"/><path class="vas6i4b-i"/><path class="iwgvmeuuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:warning-2-broken"} {...others} />);
}

export default Component;
