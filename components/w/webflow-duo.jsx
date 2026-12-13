import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jwvjl17nz.css';
import '../../css/j/j7auhjbxg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jwvjl17nz secondary"/><path class="j7auhjbxg primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:webflow-duo"} {...others} />);
}

export default Component;
