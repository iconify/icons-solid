import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d6sdcdpmq.css';
import '../../css/u/u172utb6l.css';
import '../../css/z/zvxv1hbab.css';
import '../../css/r/ro9eptb9g.css';
import '../../css/j/jlskjcbas.css';
import '../../css/a/asiyx6b6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d6sdcdpmq"/><path class="u172utb6l"/><path class="zvxv1hbab"/><path class="ro9eptb9g"/><path class="jlskjcbas"/><path class="asiyx6b6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:landmark"} {...others} />);
}

export default Component;
