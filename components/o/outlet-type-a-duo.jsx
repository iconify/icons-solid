import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g83v6qa_e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x9fm2pb3j.css';
import '../../css/j/ju867_caf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g83v6qa_e secondary"/><g class="dt0cm9dhy primary"><path class="x9fm2pb3j"/><path class="ju867_caf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:outlet-type-a-duo"} {...others} />);
}

export default Component;
