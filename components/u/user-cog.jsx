import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mc09prlqd.css';
import '../../css/m/mft1cfb0v.css';
import '../../css/u/uwgxuhbzf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mc09prlqd"/><path class="mft1cfb0v"/><path class="uwgxuhbzf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-cog"} {...others} />);
}

export default Component;
