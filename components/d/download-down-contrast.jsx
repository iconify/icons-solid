import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s-t-1rwgu.css';
import '../../css/w/w0wwoqbpq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s-t-1rwgu"/><path class="w0wwoqbpq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:download-down-contrast"} {...others} />);
}

export default Component;
