import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wyhn-tb3g.css';
import '../../css/y/yn_top7jb.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="wyhn-tb3g"/><path class="yn_top7jb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:freebsd-wordmark"} {...others} />);
}

export default Component;
