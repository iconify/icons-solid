import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j-ojhnfkp.css';
import '../../css/o/okzbjbcfv.css';
import '../../css/e/e582f1u6a.css';
import '../../css/g/gc1ic58dj.css';
import '../../css/m/md34l6b5q.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="j-ojhnfkp"/><path class="okzbjbcfv"/><path class="e582f1u6a"/><path class="gc1ic58dj"/><path class="md34l6b5q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:wagtail-wordmark"} {...others} />);
}

export default Component;
