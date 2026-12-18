import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/havhdsb5t.css';
import '../../css/u/ujv9nob0s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="havhdsb5t"/><path class="ujv9nob0s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:file-02-duo-stroke"} {...others} />);
}

export default Component;
