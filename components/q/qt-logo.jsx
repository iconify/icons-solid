import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x-cdk7tgv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x-cdk7tgv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:qt-logo"} {...others} />);
}

export default Component;
