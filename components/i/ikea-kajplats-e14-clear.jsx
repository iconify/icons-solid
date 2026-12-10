import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/atc0xibgq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="atc0xibgq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:ikea-kajplats-e14-clear"} {...others} />);
}

export default Component;
