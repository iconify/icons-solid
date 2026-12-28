import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n8-tozbeg.css';
import '../../css/s/sjp0hubxy.css';
import '../../css/g/gud_mwbwy.css';
import '../../css/u/ud-jpru5o.css';
import '../../css/k/k69kij22x.css';
import '../../css/u/ujjfq0bfy.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="n8-tozbeg"/><path class="sjp0hubxy"/><path class="gud_mwbwy"/><path class="ud-jpru5o"/><g transform="translate(-39 -24.8)scale(8.53333)"><path class="k69kij22x"/><circle class="ujjfq0bfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:na-1x1"} {...others} />);
}

export default Component;
