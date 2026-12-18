import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/olnc5haxn.css';
import '../../css/k/kyjo5ofqw.css';
import '../../css/b/bvnh70icz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="olnc5haxn"/><path class="kyjo5ofqw"/><path class="bvnh70icz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-stack"} {...others} />);
}

export default Component;
