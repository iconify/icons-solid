import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/egqyq0b3m.css';
import '../../css/l/ly4gzdb8n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="egqyq0b3m"/><path class="ly4gzdb8n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:floppy-duo-stroke"} {...others} />);
}

export default Component;
