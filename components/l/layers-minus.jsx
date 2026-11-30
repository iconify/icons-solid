import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wl8xgdglq.css';
import '../../css/o/o-60-13os.css';
import '../../css/w/wwyvoboyw.css';
import '../../css/j/jga6bacwl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wl8xgdglq"/><path class="o-60-13os"/><path class="wwyvoboyw"/><path class="jga6bacwl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layers-minus"} {...others} />);
}

export default Component;
