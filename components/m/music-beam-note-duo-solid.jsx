import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v5o5y-rat.css';
import '../../css/k/kj-x2pb9t.css';
import '../../css/w/wiu5jbp6q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v5o5y-rat"/><path class="kj-x2pb9t"/><path class="wiu5jbp6q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:music-beam-note-duo-solid"} {...others} />);
}

export default Component;
