import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g3ftsqq1u.css';
import '../../css/y/ynr1dumxv.css';
import '../../css/u/une7tebir.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="g3ftsqq1u"/><path class="ynr1dumxv"/><path class="une7tebir"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scaling"} {...others} />);
}

export default Component;
