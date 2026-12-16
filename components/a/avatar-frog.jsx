import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o96e-ac1p.css';
import '../../css/e/ecx36p-4m.css';
import '../../css/u/ul4lp4b0p.css';
import '../../css/g/ggybaebrw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o96e-ac1p wm-k"/><path class="ecx36p-4m wm-k"/><path class="ul4lp4b0p wm-k"/><path class="ggybaebrw wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:avatar-frog"} {...others} />);
}

export default Component;
