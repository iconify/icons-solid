import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx6pz-ejl.css';
import '../../css/s/sr19grb9y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jx6pz-ejl"/><path class="sr19grb9y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:thumb-reaction-dislike-contrast"} {...others} />);
}

export default Component;
