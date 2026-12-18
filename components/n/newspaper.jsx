import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ukdrqrh1i.css';
import '../../css/f/fmfpz6nbn.css';
import '../../css/d/dew9h5bhs.css';
import '../../css/r/rtc5vcgve.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ukdrqrh1i"/><path class="fmfpz6nbn"/><path class="dew9h5bhs"/><path class="rtc5vcgve"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:newspaper"} {...others} />);
}

export default Component;
