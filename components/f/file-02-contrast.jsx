import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vva5c0b_b.css';
import '../../css/v/v4n8fq-me.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vva5c0b_b"/><path class="v4n8fq-me"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:file-02-contrast"} {...others} />);
}

export default Component;
