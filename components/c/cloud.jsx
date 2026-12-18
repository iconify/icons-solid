import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sdg34ub-e.css';
import '../../css/c/cfemz2blx.css';
import '../../css/i/ivxoi8bnw.css';
import '../../css/v/vbsnh8z0h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sdg34ub-e"><path class="cfemz2blx"/><path class="ivxoi8bnw"/><path class="vbsnh8z0h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud"} {...others} />);
}

export default Component;
