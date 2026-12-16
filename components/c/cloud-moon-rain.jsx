import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pr5mcdcdp.css';
import '../../css/b/biizantvs.css';
import '../../css/p/p1zvoa7dm.css';
import '../../css/p/pgf4tcubu.css';
import '../../css/r/refcjj92h.css';
import '../../css/d/dkfws9ftw.css';
import '../../css/p/plcu17baa.css';
import '../../css/e/ebnprjb9w.css';
import '../../css/t/tyoafldun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pr5mcdcdp"/><path class="biizantvs"/><path class="p1zvoa7dm wm-shine"/><path class="pgf4tcubu wm-k"/><path class="refcjj92h wm-a"/><path class="dkfws9ftw wm-s"/><path class="plcu17baa"/><path class="ebnprjb9w"/><path class="tyoafldun wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cloud-moon-rain"} {...others} />);
}

export default Component;
