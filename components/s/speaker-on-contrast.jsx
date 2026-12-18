import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b038w0b2g.css';
import '../../css/j/j05sypg4g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b038w0b2g"/><path class="j05sypg4g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:speaker-on-contrast"} {...others} />);
}

export default Component;
