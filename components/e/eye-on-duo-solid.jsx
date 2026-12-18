import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bobfxtmja.css';
import '../../css/o/ohrkblbnh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bobfxtmja"/><path clip-rule="evenodd" class="ohrkblbnh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eye-on-duo-solid"} {...others} />);
}

export default Component;
