import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fi7sul62q.css';
import '../../css/g/gp1-isbqy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fi7sul62q"/><path class="gp1-isbqy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:play-circle"} {...others} />);
}

export default Component;
