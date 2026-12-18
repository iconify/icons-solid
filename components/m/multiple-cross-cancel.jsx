import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t1r26eb2z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t1r26eb2z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:multiple-cross-cancel"} {...others} />);
}

export default Component;
