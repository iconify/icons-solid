import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ofnyp3-_r.css';
import '../../css/i/ix-d_rbfj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ofnyp3-_r"/><path class="ix-d_rbfj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:thumb-reaction-like-contrast"} {...others} />);
}

export default Component;
