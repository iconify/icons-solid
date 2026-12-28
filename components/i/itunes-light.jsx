import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b8b_qy-lb.css';
import '../../css/g/gnhodvpuw.css';
import '../../css/c/cv93njbqw.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="b8b_qy-lb"/><path class="gnhodvpuw"/><path class="cv93njbqw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:itunes-light"} {...others} />);
}

export default Component;
