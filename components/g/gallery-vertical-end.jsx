import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/csf4wwbbg.css';
import '../../css/h/h4sp_hb7u.css';
import '../../css/s/s9o4lpbap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="csf4wwbbg"/><path class="h4sp_hb7u"/><path class="s9o4lpbap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-vertical-end"} {...others} />);
}

export default Component;
