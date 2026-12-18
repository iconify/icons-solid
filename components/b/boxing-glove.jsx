import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xfd__fssy.css';
import '../../css/j/jb01bacjy.css';
import '../../css/e/eqodcibzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xfd__fssy"/><path class="jb01bacjy"/><path class="eqodcibzz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:boxing-glove"} {...others} />);
}

export default Component;
