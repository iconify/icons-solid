import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zu_6qmb6g.css';
import '../../css/c/c0b3c8wim.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zu_6qmb6g"/><path class="c0b3c8wim"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sun-contrast"} {...others} />);
}

export default Component;
