import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/as7u5acup.css';
import '../../css/t/t260qb9fp.css';
import '../../css/z/zmjjefbji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="as7u5acup"/><path class="t260qb9fp"/><path class="zmjjefbji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:octagon-pause"} {...others} />);
}

export default Component;
