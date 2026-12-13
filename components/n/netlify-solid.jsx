import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oj8-ngbih.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oj8-ngbih"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:netlify-solid"} {...others} />);
}

export default Component;
