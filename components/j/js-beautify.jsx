import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rq8y_n2ue.css';
import '../../css/v/vkor8ccry.css';
import '../../css/g/ge9sfxb1i.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="rq8y_n2ue"/><path class="vkor8ccry"/><path class="ge9sfxb1i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-icon-theme:js-beautify"} {...others} />);
}

export default Component;
