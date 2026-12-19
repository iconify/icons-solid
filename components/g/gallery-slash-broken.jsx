import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/ph8udcbqv.css';
import '../../css/e/ejt7n4baj.css';
import '../../css/m/midc-0aem.css';
import '../../css/f/f6wdyebus.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/i/ihn70_-ci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ph8udcbqv"/><path class="ejt7n4baj"/><path class="midc-0aem"/><path class="f6wdyebus"/><path class="rsrhfac5n"/><path class="ihn70_-ci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-slash-broken"} {...others} />);
}

export default Component;
