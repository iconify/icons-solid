import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/is6_vcctw.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/c/cfsvdza7q.css';
import '../../css/l/lczr4xbba.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="is6_vcctw"/><path class="n9h5_9byn"/><path class="cfsvdza7q"/><path class="lczr4xbba"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hash"} {...others} />);
}

export default Component;
