import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qza3e9mby.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qza3e9mby"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:gardena-4700-2-inox"} {...others} />);
}

export default Component;
