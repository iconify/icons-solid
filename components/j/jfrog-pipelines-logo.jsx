import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oo9_jrbym.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oo9_jrbym"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:jfrog-pipelines-logo"} {...others} />);
}

export default Component;
