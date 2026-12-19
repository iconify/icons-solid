import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s90w7ibfg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s90w7ibfg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:expand-arrows-line-horiz"} {...others} />);
}

export default Component;
