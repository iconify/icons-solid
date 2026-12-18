import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o8jb8fbye.css';
import '../../css/i/iiqe6rb0r.css';
import '../../css/l/losky_bho.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o8jb8fbye"/><path class="iiqe6rb0r"/><path class="losky_bho"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eye-on-contrast"} {...others} />);
}

export default Component;
